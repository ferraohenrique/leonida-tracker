export interface Position {
  x: number;
  y: number;
}

export interface ControlPoint {
  map: Position;
  image: Position;
}

export type Affine = (source: Position) => Position;

// Resolve a least-squares fit for each image axis, with pivoting for singular inputs.
export function fitAffine(points: readonly ControlPoint[]): Affine {
  if (points.length < 3) throw new Error("São necessários três pontos de controle ou mais.");
  const matrix = Array.from({ length: 3 }, () => Array<number>(5).fill(0));
  for (const { map, image } of points) {
    if (![map.x, map.y, image.x, image.y].every(Number.isFinite)) throw new Error("Coordenadas inválidas.");
    const features = [map.x / 1024, map.y / 1024, 1];
    features.forEach((feature, row) => {
      features.forEach((value, column) => { matrix[row][column] += feature * value; });
      matrix[row][3] += feature * image.x;
      matrix[row][4] += feature * image.y;
    });
  }

  for (let column = 0; column < 3; column++) {
    let pivot = column;
    for (let row = column + 1; row < 3; row++) {
      if (Math.abs(matrix[row][column]) > Math.abs(matrix[pivot][column])) pivot = row;
    }
    [matrix[pivot], matrix[column]] = [matrix[column], matrix[pivot]];
    const scale = matrix[column][column];
    if (Math.abs(scale) < 1e-10) throw new Error("Distribua os pontos pelo mapa. Os controles não podem ser colineares.");
    matrix[column] = matrix[column].map((value) => value / scale);
    for (let row = 0; row < 3; row++) {
      if (row === column) continue;
      const weight = matrix[row][column];
      matrix[row] = matrix[row].map((value, index) => value - weight * matrix[column][index]);
    }
  }
  return ({ x, y }) => ({
    x: x / 1024 * matrix[0][3] + y / 1024 * matrix[1][3] + matrix[2][3],
    y: x / 1024 * matrix[0][4] + y / 1024 * matrix[1][4] + matrix[2][4],
  });
}

export function alignmentErrors(transform: Affine, validation: readonly ControlPoint[]) {
  if (!validation.length) throw new Error("Informe pontos independentes de validação.");
  const distances = validation.map(({ map, image }) => {
    const actual = transform(map);
    return Math.hypot(actual.x - image.x, actual.y - image.y);
  });
  return { rms: Math.sqrt(distances.reduce((total, value) => total + value ** 2, 0) / distances.length), max: Math.max(...distances) };
}

export const posterDimensions = { width: 2805, height: 3840 };

interface Reference extends ControlPoint {
  id: string;
}

export function calibratePoster(input: unknown) {
  if (!input || typeof input !== "object" || !("control" in input) || !("validation" in input)) {
    throw new Error("Informe as listas control e validation.");
  }
  if (!Array.isArray(input.control) || !Array.isArray(input.validation) || input.control.length < 3 || input.validation.length < 3) {
    throw new Error("Informe pelo menos três controles e três referências independentes.");
  }
  const used = new Set<string>();
  const positions = new Set<string>();
  for (const reference of [...input.control, ...input.validation] as Reference[]) {
    const { id, map, image } = reference ?? {};
    if (typeof id !== "string" || !id.trim() || used.has(id)) throw new Error("Use um ID distinto por referência.");
    used.add(id);
    if (![map?.x, map?.y, image?.x, image?.y].every(Number.isFinite) ||
        map.x < 0 || map.y < 0 || map.x > 1024 || map.y > 1024 ||
        image.x < 0 || image.y < 0 || image.x >= posterDimensions.width || image.y >= posterDimensions.height) {
      throw new Error("Referência fora dos limites: " + id);
    }
    const position = map.x + ":" + map.y;
    if (positions.has(position)) throw new Error("Cada referência precisa de uma localização distinta.");
    positions.add(position);
  }

  const control = input.control as Reference[];
  const validation = input.validation as Reference[];
  const transform = fitAffine(control);
  return {
    transform,
    training: alignmentErrors(transform, control),
    validation: alignmentErrors(transform, validation),
    references: validation.map(({ id, map, image }) => {
      const calculated = transform(map);
      return { id, calculated, expected: image, errorPx: Math.hypot(calculated.x - image.x, calculated.y - image.y) };
    }),
  };
}

export function calibratedPoster(input: unknown) {
  const result = calibratePoster(input);
  if (result.validation.rms > 12 || result.validation.max > 20) {
    throw new Error("A calibração ultrapassa a tolerância de 12 px RMS ou 20 px de erro máximo.");
  }
  return result;
}
