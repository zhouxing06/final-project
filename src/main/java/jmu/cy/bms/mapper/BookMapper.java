package jmu.cy.bms.mapper;

import jmu.cy.bms.vo.Book;
import org.apache.ibatis.annotations.Param;
import java.util.List;

/**
 * 图书数据访问层接口
 * @author cy
 */
public interface BookMapper {
    
    /**
     * 插入图书
     */
    int insert(Book book);
    
    /**
     * 更新图书信息
     */
    int update(Book book);
    
    /**
     * 根据ID删除图书
     */
    int deleteById(@Param("bookId") Integer bookId);
    
    /**
     * 根据ID查询图书
     */
    Book findById(@Param("bookId") Integer bookId);
    
    /**
     * 查询所有图书（带关联分类信息）
     */
    List<Book> findAll();
    
    /**
     * 根据书名模糊查询
     */
    List<Book> findByName(@Param("bookName") String bookName);
    
    /**
     * 搜索图书（支持书名、作者、出版社）
     */
    List<Book> searchBooks(@Param("keyword") String keyword);
    
    /**
     * 根据分类ID查询图书
     */
    List<Book> findByCategoryId(@Param("categoryId") Integer categoryId);
    
    /**
     * 更新库存
     */
    int updateStock(@Param("bookId") Integer bookId, @Param("quantity") Integer quantity);
}