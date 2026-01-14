package jmu.cy.bms.service;

import jmu.cy.bms.mapper.BorrowRecordMapper;
import jmu.cy.bms.mapper.UserMapper;
import jmu.cy.bms.vo.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * 用户业务层实现类
 * @author cy
 */
@Service
@Transactional
public class UserServiceImpl implements UserService {
    
    @Autowired
    private UserMapper userMapper;
    
    @Autowired
    private BorrowRecordMapper borrowRecordMapper;
    
    @Override
    public User login(String username, String password) {
        return userMapper.login(username, password);
    }
    
    @Override
    public boolean register(User user) {
        // 设置默认角色为普通用户(roleId=2)
        if (user.getRoleId() == null) {
            user.setRoleId(2);
        }
        return userMapper.insert(user) > 0;
    }
    
    @Override
    public boolean updateUser(User user) {
        return userMapper.update(user) > 0;
    }
    
    @Override
    public boolean deleteUser(Integer userId) {
        // 1. 查询用户是否存在
        User user = userMapper.findById(userId);
        if (user == null) {
            return false;
        }
        
        // 2. 不允许删除管理员账号（roleId=1）
        if (user.getRoleId() == 1) {
            return false;
        }
        
        // 3. 先删除该用户的所有借阅记录（级联删除）
        borrowRecordMapper.deleteByUserId(userId);
        
        // 4. 删除用户
        int rows = userMapper.deleteById(userId);
        return rows > 0;
    }
    
    @Override
    public User getUserById(Integer userId) {
        return userMapper.findById(userId);
    }
    
    @Override
    public List<User> getAllUsers() {
        return userMapper.findAll();
    }
    
    @Override
    public boolean checkUsernameExists(String username) {
        return userMapper.findByUsername(username) != null;
    }
}