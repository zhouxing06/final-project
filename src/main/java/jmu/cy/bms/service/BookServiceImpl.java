package jmu.cy.bms.service;

import jmu.cy.bms.mapper.BookMapper;
import jmu.cy.bms.vo.Book;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * 图书业务层实现类
 * @author cy
 */
@Service
@Transactional
public class BookServiceImpl implements BookService {
    
    @Autowired
    private BookMapper bookMapper;
    
    @Override
    public boolean addBook(Book book) {
        return bookMapper.insert(book) > 0;
    }
    
    @Override
    public boolean updateBook(Book book) {
        return bookMapper.update(book) > 0;
    }
    
    @Override
    public boolean deleteBook(Integer bookId) {
        return bookMapper.deleteById(bookId) > 0;
    }
    
    @Override
    public Book getBookById(Integer bookId) {
        return bookMapper.findById(bookId);
    }
    
    @Override
    public List<Book> getAllBooks() {
        return bookMapper.findAll();
    }
    
    @Override
    public List<Book> searchBooks(String keyword) {
        return bookMapper.searchBooks(keyword);
    }
    
    @Override
    public List<Book> getBooksByCategory(Integer categoryId) {
        return bookMapper.findByCategoryId(categoryId);
    }
}