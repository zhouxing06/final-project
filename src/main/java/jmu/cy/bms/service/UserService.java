package jmu.cy.bms.service;

import jmu.cy.bms.vo.User;
import java.util.List;

/**
 * 用户业务层接口
 * @author cy
 */
public interface UserService {
    
    /**
     * 用户登录
     */
    User login(String username, String password);
    
    /**
     * 用户注册
     */
    boolean register(User user);
    
    /**
     * 更新用户信息
     */
    boolean updateUser(User user);
    
    /**
     * 删除用户
     */
    boolean deleteUser(Integer userId);
    
    /**
     * 根据ID查询用户
     */
    User getUserById(Integer userId);
    
    /**
     * 查询所有用户
     */
    List<User> getAllUsers();
    
    /**
     * 检查用户名是否存在
     */
    boolean checkUsernameExists(String username);
}