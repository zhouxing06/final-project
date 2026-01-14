package jmu.cy.bms.service;

import jmu.cy.bms.vo.Book;
import java.util.List;

/**
 * 图书业务层接口
 * @author cy
 */
public interface BookService {
    
    /**
     * 添加图书
     */
    boolean addBook(Book book);
    
    /**
     * 更新图书信息
     */
    boolean updateBook(Book book);
    
    /**
     * 删除图书
     */
    boolean deleteBook(Integer bookId);
    
    /**
     * 根据ID查询图书
     */
    Book getBookById(Integer bookId);
    
    /**
     * 查询所有图书
     */
    List<Book> getAllBooks();
    
    /**
     * 根据书名查询
     */
    List<Book> searchBooks(String keyword);
    
    /**
     * 根据分类查询
     */
    List<Book> getBooksByCategory(Integer categoryId);
}