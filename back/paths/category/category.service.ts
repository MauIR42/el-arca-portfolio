import * as categoryRepository from "./category.repository";

export async function list() {
  return categoryRepository.findMany();
}
