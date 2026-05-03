import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  ForbiddenException,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Role } from '../common/enums/role.enum';

@ApiTags('users')
@ApiBearerAuth()
@Controller('users')
@UseGuards(JwtAuthGuard, RolesGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  @Roles(Role.DEVELOPER)
  @ApiOperation({ summary: 'Crear usuario (solo DEVELOPER)' })
  @ApiResponse({ status: 201, description: 'Usuario creado' })
  @ApiResponse({ status: 403, description: 'No autorizado' })
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener usuarios' })
  @ApiResponse({ status: 200, description: 'Lista de usuarios' })
  async findAll(@CurrentUser() currentUser: any) {
    if (currentUser.role === Role.ADMIN || currentUser.role === Role.DEVELOPER) {
      return this.usersService.findAll();
    }
    return this.usersService.findOne(currentUser.id);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener usuario por ID' })
  @ApiResponse({ status: 200, description: 'Usuario encontrado' })
  @ApiResponse({ status: 403, description: 'No autorizado' })
  async findOne(@Param('id', ParseIntPipe) id: number, @CurrentUser() currentUser: any) {
    if (currentUser.role === Role.ADMIN || currentUser.role === Role.DEVELOPER) {
      return this.usersService.findOne(id);
    }
    if (currentUser.id !== id) {
      throw new ForbiddenException('No tienes permiso para ver este usuario');
    }
    return this.usersService.findOne(id);
  }

  @Patch(':id')
  @Roles(Role.DEVELOPER)
  @ApiOperation({ summary: 'Actualizar usuario (solo DEVELOPER)' })
  @ApiResponse({ status: 200, description: 'Usuario actualizado' })
  update(@Param('id', ParseIntPipe) id: number, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Eliminar usuario (solo ADMIN)' })
  @ApiResponse({ status: 200, description: 'Usuario eliminado' })
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.remove(id);
  }

  @Patch(':id/make-admin')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Asignar rol ADMIN (solo ADMIN)' })
  @ApiResponse({ status: 200, description: 'Rol actualizado' })
  makeAdmin(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.makeAdmin(id);
  }
}