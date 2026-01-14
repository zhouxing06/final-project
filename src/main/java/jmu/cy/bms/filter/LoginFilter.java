package jmu.cy.bms.filter;

import javax.servlet.*;
import javax.servlet.annotation.WebFilter;
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.servlet.http.HttpSession;
import java.io.IOException;

/**
 * 登录过滤器 - 拦截未登录用户
 * @author cy
 */
@WebFilter(urlPatterns = {"/book/*", "/borrow/*", "/index.jsp"})
public class LoginFilter implements Filter {
    
    @Override
    public void init(FilterConfig filterConfig) throws ServletException {
        System.out.println("LoginFilter初始化");
    }
    
    @Override
    public void doFilter(ServletRequest request, ServletResponse response, FilterChain chain)
            throws IOException, ServletException {
        
        HttpServletRequest req = (HttpServletRequest) request;
        HttpServletResponse resp = (HttpServletResponse) response;
        HttpSession session = req.getSession();
        
        // 检查是否登录
        Object loginUser = session.getAttribute("loginUser");
        
        // 如果未登录，重定向到登录页面
        if (loginUser == null) {
            resp.sendRedirect(req.getContextPath() + "/login.jsp");
            return;
        }
        
        // 已登录，继续执行
        chain.doFilter(request, response);
    }
    
    @Override
    public void destroy() {
        System.out.println("LoginFilter销毁");
    }
}