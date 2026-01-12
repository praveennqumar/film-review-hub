import { SetMetadata } from '@nestjs/common';
import { Role} from "@prisma/client";
import { ROLES_KEY } from 'src/common/constants/constant-keys';

export function Roles(...roles: Role[]) {
  return SetMetadata(ROLES_KEY, roles);
}


