/*import { Controller , Get , Param, NotFoundException} from '@nestjs/common';
import { UsersService } from './users.service';
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService){}
  @Get()
  getUsers(){
    return this.usersService.findAll();
  }
  
  @Get('role/:role')
  getUsersByRole(@Param('role') role: string){
    const users=this.usersService.findByRole(role);
    if(!users || users.length===0){
      throw new NotFoundException('No users found with this role');

    } 
    return users;
  }
  @Get(':id')
  getUserById(@Param('id') id: string){
    const user=this.usersService.findOne(Number(id));
    if (!user){
      throw new NotFoundException('User not found');
    }
    return user;
  }
} */
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
@Controller('users')
export class UsersController {
constructor(private readonly usersService: UsersService) {}
@Post()
create(@Body() createUserDto: CreateUserDto) {
return this.usersService.create(createUserDto);
}
@Get()
findAll() {
return this.usersService.findAll();
}
@Get(':id')
findOne(@Param('id') id: string) {
return this.usersService.findOne(+id);
}
@Patch(':id')
update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
return this.usersService.update(+id, updateUserDto);
}
@Delete(':id')
remove(@Param('id') id: string) {
return this.usersService.remove(+id);
}
}