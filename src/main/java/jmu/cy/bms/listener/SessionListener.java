package jmu.cy.bms.listener;

import javax.servlet.annotation.WebListener;
import javax.servlet.http.HttpSessionEvent;
import javax.servlet.http.HttpSessionListener;

/**
 * Session监听器 - 监听Session的创建和销毁
 * @author cy
 */
@WebListener
public class SessionListener implements HttpSessionListener {
    
    private static int onlineCount = 0;
    
    @Override
    public void sessionCreated(HttpSessionEvent se) {
        onlineCount++;
        System.out.println("新用户上线，当前在线人数：" + onlineCount);
        se.getSession().getServletContext().setAttribute("onlineCount", onlineCount);
    }
    
    @Override
    public void sessionDestroyed(HttpSessionEvent se) {
        onlineCount--;
        System.out.println("用户下线，当前在线人数：" + onlineCount);
        se.getSession().getServletContext().setAttribute("onlineCount", onlineCount);
    }
    
    public static int getOnlineCount() {
        return onlineCount;
    }
}