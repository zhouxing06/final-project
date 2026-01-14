package jmu.cy.bms.mapper;

import jmu.cy.bms.vo.Category;
import org.apache.ibatis.annotations.Param;
import java.util.List;

/**
 * 分类数据访问层接口
 * @author cy
 */
public interface CategoryMapper {
    
    /**
     * 插入分类
     */
    int insert(Category category);
    
    /**
     * 更新分类信息
     */
    int update(Category category);
    
    /**
     * 根据ID删除分类
     */
    int deleteById(@Param("categoryId") Integer categoryId);
    
    /**
     * 根据ID查询分类
     */
    Category findById(@Param("categoryId") Integer categoryId);
    
    /**
     * 查询所有分类
     */
    List<Category> findAll();
}