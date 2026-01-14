package jmu.cy.bms.service;

import jmu.cy.bms.vo.BorrowRecord;
import java.util.List;

/**
 * 借阅业务层接口
 * @author cy
 */
public interface BorrowService {
    
    /**
     * 借书
     */
    boolean borrowBook(Integer userId, Integer bookId, int days);
    
    /**
     * 还书
     */
    boolean returnBook(Integer recordId);
    
    /**
     * 查询所有借阅记录
     */
    List<BorrowRecord> getAllRecords();
    
    /**
     * 查询用户的借阅记录
     */
    List<BorrowRecord> getUserRecords(Integer userId);
    
    /**
     * 查询图书的借阅记录
     */
    List<BorrowRecord> getBookRecords(Integer bookId);
    
    /**
     * 查询逾期记录
     */
    List<BorrowRecord> getOverdueRecords();
}