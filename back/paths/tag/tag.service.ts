import * as tagRepository from "./tag.repository";

export async function list(){
    return tagRepository.findMany({
    filters: {
        activeOnly: true
    }
  });
    
}