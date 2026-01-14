package jmu.cy.bms.service;

import jmu.cy.bms.mapper.BookMapper;
import jmu.cy.bms.mapper.BorrowRecordMapper;
import jmu.cy.bms.vo.Book;
import jmu.cy.bms.vo.BorrowRecord;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Calendar;
import java.util.Date;
import java.util.List;

/**
 * 借阅业务层实现类（最终修复版）
 * @author cy
 * 
 * 数据库字段说明：
 * - borrow_date: 借阅日期
 * - return_date: 应还日期（借阅时设置）
 * - actual_return_date: 实际归还日期（归还时设置，初始为NULL）
 * - status: 0-借阅中, 1-已归还, 2-逾期归还
 */
@Service
@Transactional
public class BorrowServiceImpl implements BorrowService {
    
    @Autowired
    private BorrowRecordMapper borrowRecordMapper;
    
    @Autowired
    private BookMapper bookMapper;
    
    @Override
    public boolean borrowBook(Integer userId, Integer bookId, int days) {
        // 检查库存
        Book book = bookMapper.findById(bookId);
        if (book == null || book.getStock() <= 0) {
            return false;
        }
        
        // 创建借阅记录
        BorrowRecord record = new BorrowRecord();
        record.setUserId(userId);
        record.setBookId(bookId);
        record.setBorrowDate(new Date());
        
        // ✅ 修复：计算应还日期（return_date字段）
        Calendar calendar = Calendar.getInstance();
        calendar.add(Calendar.DAY_OF_MONTH, days);
        record.setReturnDate(calendar.getTime());  // 应还日期
        
        // ✅ 修复：实际归还日期初始为null
        record.setActualReturnDate(null);  // 未归还
        
        record.setStatus(0); // 借阅中
        
        // 减少库存
        bookMapper.updateStock(bookId, -1);
        
        return borrowRecordMapper.insert(record) > 0;
    }
    
    @Override
    public boolean returnBook(Integer recordId) {
        BorrowRecord record = borrowRecordMapper.findById(recordId);
        if (record == null || record.getStatus() != 0) {
            return false;
        }
        
        // ✅ 修复：设置实际归还日期（actual_return_date字段）
        record.setActualReturnDate(new Date());
        
        // ✅ 修复：判断是否逾期（对比应还日期return_date）
        if (record.getActualReturnDate().after(record.getReturnDate())) {
            record.setStatus(2); // 逾期归还
        } else {
            record.setStatus(1); // 正常归还
        }
        
        // 增加库存
        bookMapper.updateStock(record.getBookId(), 1);
        
        return borrowRecordMapper.update(record) > 0;
    }
    
    @Override
    public List<BorrowRecord> getAllRecords() {
        return borrowRecordMapper.findAll();
    }
    
    @Override
    public List<BorrowRecord> getUserRecords(Integer userId) {
        return borrowRecordMapper.findByUserId(userId);
    }
    
    @Override
    public List<BorrowRecord> getBookRecords(Integer bookId) {
        return borrowRecordMapper.findByBookId(bookId);
    }
    
    @Override
    public List<BorrowRecord> getOverdueRecords() {
        return borrowRecordMapper.findOverdueRecords();
    }
}