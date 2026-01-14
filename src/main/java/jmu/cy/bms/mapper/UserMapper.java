package jmu.cy.bms.mapper;

import jmu.cy.bms.vo.User;
import org.apache.ibatis.annotations.Param;
import java.util.List;

/**
 * 用户数据访问层接口
 * @author cy
 */
public interface UserMapper {
    
    /**
     * 根据用户名查询用户
     */
    User findByUsername(@Param("username") String username);
    
    /**
     * 根据用户名和密码查询用户（用于登录）
     */
    User login(@Param("username") String username, @Param("password") String password);
    
    /**
     * 插入用户（注册）
     */
    int insert(User user);
    
    /**
     * 更新用户信息
     */
    int update(User user);
    
    /**
     * 根据ID删除用户
     */
    int deleteById(@Param("userId") Integer userId);
    
    /**
     * 根据ID查询用户
     */
    User findById(@Param("userId") Integer userId);
    
    /**
     * 查询所有用户（带关联角色信息）
     */
    List<User> findAll();
}