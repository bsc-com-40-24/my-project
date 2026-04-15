/*import { Controller , Get ,Param, NotFoundException} from '@nestjs/common';
import { BooksService } from './books.service';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService){}
  @Get()
  getBooks(){
    return this.booksService.findAll();
  }
  @Get(':id')
  getBookById(@Param('id') id: string){
    const book=this.booksService.findOne(Number(id));
    if(!book){
      throw new NotFoundException('Book not found');
    }
    return book;
  }
  @Get('author/:author')
  getBooksByAuthor(@Param('author')
  author: string){
    const books=this.booksService.findByAuthor(author);
    if(!books || books.length===0){
      throw new NotFoundException('No books found for this author');
    }
    return books;
  }
} */
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
@Controller('books')
export class BooksController {
constructor(private readonly booksService: BooksService) {}
// POST /books — create a new book
@Post()
create(@Body() createBookDto: CreateBookDto) {
return this.booksService.create(createBookDto);
}
// GET /books — get all books
@Get()
findAll() {
return this.booksService.findAll();
}
// GET /books/:id — get one book
@Get(':id')
findOne(@Param('id') id: string) {
return this.booksService.findOne(+id);
}
// PATCH /books/:id — update a book
@Patch(':id')
update(@Param('id') id: string, @Body() updateBookDto: UpdateBookDto) {
  console.log('Update Data', updateBookDto);
return this.booksService.update(+id, updateBookDto);
}
// DELETE /books/:id — delete a book
@Delete(':id')
remove(@Param('id') id: string) {
return this.booksService.remove(+id);
}
}