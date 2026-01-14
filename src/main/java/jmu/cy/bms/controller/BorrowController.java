package jmu.cy.bms.controller;

import jmu.cy.bms.service.BorrowService;
import jmu.cy.bms.vo.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpSession;
import java.util.HashMap;
import java.util.Map;

/**
 * 借阅控制器
 * @author cy
 */
@Controller
@RequestMapping("/borrow")
public class BorrowController {
    
    @Autowired
    private BorrowService borrowService;
    
    /**
     * 借书
     */
    @PostMapping("/borrow")
    @ResponseBody
    public Map<String, Object> borrow(@RequestParam Integer bookId, 
                                     @RequestParam(defaultValue = "30") int days,
                                     HttpSession session) {
        Map<String, Object> result = new HashMap<>();
        
        User loginUser = (User) session.getAttribute("loginUser");
        if (loginUser == null) {
            result.put("success", false);
            result.put("message", "请先登录");
            return result;
        }
        
        boolean success = borrowService.borrowBook(loginUser.getUserId(), bookId, days);
        result.put("success", success);
        result.put("message", success ? "借阅成功" : "借阅失败，库存不足");
        return result;
    }
    
    /**
     * 还书
     */
    @PostMapping("/return")
    @ResponseBody
    public Map<String, Object> returnBook(@RequestParam Integer recordId) {
        Map<String, Object> result = new HashMap<>();
        boolean success = borrowService.returnBook(recordId);
        result.put("success", success);
        result.put("message", success ? "归还成功" : "归还失败");
        return result;
    }
    
    /**
     * 获取所有借阅记录（管理员）
     */
    @GetMapping({"/list", "/allRecords"})
    @ResponseBody
    public Map<String, Object> allRecords() {
        Map<String, Object> result = new HashMap<>();
        result.put("success", true);
        result.put("data", borrowService.getAllRecords());
        return result;
    }
    
    /**
     * 获取当前用户的借阅记录
     */
    @GetMapping("/myRecords")
    @ResponseBody
    public Map<String, Object> myRecords(HttpSession session) {
        Map<String, Object> result = new HashMap<>();
        
        User loginUser = (User) session.getAttribute("loginUser");
        if (loginUser == null) {
            result.put("success", false);
            result.put("message", "请先登录");
            return result;
        }
        
        result.put("success", true);
        result.put("data", borrowService.getUserRecords(loginUser.getUserId()));
        return result;
    }
    
    /**
     * 获取逾期记录（管理员）
     */
    @GetMapping({"/overdue", "/overdueRecords"})
    @ResponseBody
    public Map<String, Object> overdueRecords() {
        Map<String, Object> result = new HashMap<>();
        result.put("success", true);
        result.put("data", borrowService.getOverdueRecords());
        return result;
    }
}