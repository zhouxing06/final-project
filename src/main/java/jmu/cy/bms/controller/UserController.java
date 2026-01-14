package jmu.cy.bms.controller;

import jmu.cy.bms.service.UserService;
import jmu.cy.bms.vo.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpSession;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Controller
@RequestMapping("/user")
public class UserController {
    
    @Autowired
    private UserService userService;
    
    /**
     * 用户注册
     */
    @PostMapping("/register")
    @ResponseBody
    public Map<String, Object> register(@RequestBody User user) {
        Map<String, Object> result = new HashMap<>();
        boolean success = userService.register(user);
        result.put("success", success);
        result.put("message", success ? "注册成功" : "用户名已存在");
        return result;
    }
    
    /**
     * 用户登录
     */
    @PostMapping("/login")
    @ResponseBody
    public Map<String, Object> login(@RequestParam String username,
                                     @RequestParam String password,
                                     HttpSession session) {
        Map<String, Object> result = new HashMap<>();
        User user = userService.login(username, password);
        
        if (user != null) {
            session.setAttribute("loginUser", user);
            session.setMaxInactiveInterval(1800); // 30分钟
            result.put("success", true);
            result.put("message", "登录成功");
            result.put("user", user);
        } else {
            result.put("success", false);
            result.put("message", "用户名或密码错误");
        }
        
        return result;
    }
    
    /**
     * 用户注销
     */
    @GetMapping("/logout")
    public String logout(HttpSession session) {
        session.removeAttribute("loginUser");
        session.invalidate();
        return "redirect:/login.jsp";
    }
    
    /**
     * 查询所有用户
     */
    @GetMapping("/list")
    @ResponseBody
    public Map<String, Object> list() {
        Map<String, Object> result = new HashMap<>();
        List<User> users = userService.getAllUsers();
        result.put("success", true);
        result.put("data", users);
        return result;
    }
    
    /**
     * 删除用户（新增）
     */
    @PostMapping("/delete")
    @ResponseBody
    public Map<String, Object> deleteUser(@RequestParam Integer userId,
                                          HttpSession session) {
        Map<String, Object> result = new HashMap<>();
        
        // 1. 检查登录状态
        User loginUser = (User) session.getAttribute("loginUser");
        if (loginUser == null) {
            result.put("success", false);
            result.put("message", "请先登录");
            return result;
        }
        
        // 2. 检查是否是管理员
        if (loginUser.getRoleId() != 1) {
            result.put("success", false);
            result.put("message", "无权限操作");
            return result;
        }
        
        // 3. 不能删除自己
        if (userId.equals(loginUser.getUserId())) {
            result.put("success", false);
            result.put("message", "不能删除自己");
            return result;
        }
        
        // 4. 执行删除
        boolean success = userService.deleteUser(userId);
        result.put("success", success);
        result.put("message", success ? "删除成功" : "删除失败，该用户可能是管理员或不存在");
        
        return result;
    }
}