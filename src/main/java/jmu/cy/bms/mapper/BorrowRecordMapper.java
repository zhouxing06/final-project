package jmu.cy.bms.mapper;

import jmu.cy.bms.vo.BorrowRecord;
import org.apache.ibatis.annotations.Param;
import java.util.List;

/**
 * 借阅记录数据访问层接口
 * @author cy
 */
public interface BorrowRecordMapper {
    
    /**
     * 插入借阅记录
     */
    int insert(BorrowRecord record);
    
    /**
     * 更新借阅记录
     */
    int update(BorrowRecord record);
    
    /**
     * 根据ID查询借阅记录
     */
    BorrowRecord findById(@Param("recordId") Integer recordId);
    
    /**
     * 查询所有借阅记录（带关联用户和图书信息）
     */
    List<BorrowRecord> findAll();
    
    /**
     * 根据用户ID查询借阅记录
     */
    List<BorrowRecord> findByUserId(@Param("userId") Integer userId);
    
    /**
     * 根据图书ID查询借阅记录
     */
    List<BorrowRecord> findByBookId(@Param("bookId") Integer bookId);
    
    /**
     * 查询逾期记录
     */
    List<BorrowRecord> findOverdueRecords();
    
    /**
     * 根据用户ID删除借阅记录（新增）
     */
    int deleteByUserId(@Param("userId") Integer userId);
}