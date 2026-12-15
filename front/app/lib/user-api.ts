import { ActionState } from "@el-arca/shared/types/action";
import { User } from "@el-arca/shared/user";
import { apiPost } from "./api-connection";
import { CreateUserInput } from "@el-arca/shared/schemas/user";
import { ApiResponse } from "@el-arca/shared/types/api";


export async function createUser(form:CreateUserInput): Promise<ApiResponse<User>>{

    return apiPost<User>("/api/v1/user", form);

}