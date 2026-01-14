package jmu.cy.bms.controller;

import jmu.cy.bms.service.BookService;
import jmu.cy.bms.vo.Book;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * 图书控制器
 * @author cy
 */
@Controller
@RequestMapping("/book")
public class BookController {
    
    @Autowired
    private BookService bookService;
    
    /**
     * 获取所有图书
     */
    @GetMapping("/list")
    @ResponseBody
    public Map<String, Object> list() {
        Map<String, Object> result = new HashMap<>();
        try {
            List<Book> books = bookService.getAllBooks();
            result.put("success", true);
            result.put("data", books);
        } catch (Exception e) {
            result.put("success", false);
            result.put("message", "查询失败：" + e.getMessage());
        }
        return result;
    }
    
    /**
     * 搜索图书（支持书名、作者、出版社）
     */
    @GetMapping("/search")
    @ResponseBody
    public Map<String, Object> search(@RequestParam String keyword) {
        Map<String, Object> result = new HashMap<>();
        try {
            List<Book> books = bookService.searchBooks(keyword);
            result.put("success", true);
            result.put("data", books);
            result.put("message", "搜索成功");
        } catch (Exception e) {
            result.put("success", false);
            result.put("message", "搜索失败：" + e.getMessage());
        }
        return result;
    }
    
    /**
     * 根据分类查询
     */
    @GetMapping("/category/{categoryId}")
    @ResponseBody
    public Map<String, Object> getByCategory(@PathVariable Integer categoryId) {
        Map<String, Object> result = new HashMap<>();
        try {
            List<Book> books = bookService.getBooksByCategory(categoryId);
            result.put("success", true);
            result.put("data", books);
        } catch (Exception e) {
            result.put("success", false);
            result.put("message", "查询失败：" + e.getMessage());
        }
        return result;
    }
    
    /**
     * 添加图书
     */
    @PostMapping("/add")
    @ResponseBody
    public Map<String, Object> add(@RequestBody Book book) {
        Map<String, Object> result = new HashMap<>();
        try {
            boolean success = bookService.addBook(book);
            result.put("success", success);
            result.put("message", success ? "添加成功" : "添加失败");
        } catch (Exception e) {
            result.put("success", false);
            result.put("message", "添加失败：" + e.getMessage());
        }
        return result;
    }
    
    /**
     * 更新图书
     */
    @PostMapping("/update")
    @ResponseBody
    public Map<String, Object> update(@RequestBody Book book) {
        Map<String, Object> result = new HashMap<>();
        try {
            boolean success = bookService.updateBook(book);
            result.put("success", success);
            result.put("message", success ? "更新成功" : "更新失败");
        } catch (Exception e) {
            result.put("success", false);
            result.put("message", "更新失败：" + e.getMessage());
        }
        return result;
    }
    
    /**
     * 删除图书
     */
    @PostMapping("/delete")
    @ResponseBody
    public Map<String, Object> delete(@RequestParam Integer bookId) {
        Map<String, Object> result = new HashMap<>();
        try {
            boolean success = bookService.deleteBook(bookId);
            result.put("success", success);
            result.put("message", success ? "删除成功" : "删除失败");
        } catch (Exception e) {
            result.put("success", false);
            result.put("message", "删除失败：" + e.getMessage());
        }
        return result;
    }
    
    /**
     * 根据ID获取图书详情
     */
    @GetMapping("/{bookId}")
    @ResponseBody
    public Map<String, Object> getById(@PathVariable Integer bookId) {
        Map<String, Object> result = new HashMap<>();
        try {
            Book book = bookService.getBookById(bookId);
            if (book != null) {
                result.put("success", true);
                result.put("data", book);
            } else {
                result.put("success", false);
                result.put("message", "图书不存在");
            }
        } catch (Exception e) {
            result.put("success", false);
            result.put("message", "查询失败：" + e.getMessage());
        }
        return result;
    }
}