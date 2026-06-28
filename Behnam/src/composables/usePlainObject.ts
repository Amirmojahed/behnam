/** transforms reactive object into a plain object */
export const usePlainObject = <T>(reactiveObject: T): T => {
  return JSON.parse(JSON.stringify(reactiveObject)) as T
}
