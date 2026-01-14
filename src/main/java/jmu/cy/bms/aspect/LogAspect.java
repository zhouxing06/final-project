package jmu.cy.bms.aspect;

import org.aspectj.lang.JoinPoint;
import org.aspectj.lang.ProceedingJoinPoint;
import org.aspectj.lang.annotation.*;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.Date;

/**
 * 日志切面 - 使用AOP记录方法调用日志
 * @author cy
 */
@Aspect
@Component
public class LogAspect {
    
    /**
     * 定义切入点 - Service层所有方法
     */
    @Pointcut("execution(* jmu.cy.bms.service..*.*(..))")
    public void servicePointcut() {}
    
    /**
     * 前置通知
     */
    @Before("servicePointcut()")
    public void beforeAdvice(JoinPoint joinPoint) {
        String className = joinPoint.getTarget().getClass().getName();
        String methodName = joinPoint.getSignature().getName();
        Object[] args = joinPoint.getArgs();
        
        System.out.println("================================");
        System.out.println("【前置通知】时间：" + new Date());
        System.out.println("【前置通知】类名：" + className);
        System.out.println("【前置通知】方法：" + methodName);
        System.out.println("【前置通知】参数：" + Arrays.toString(args));
    }
    
    /**
     * 后置通知
     */
    @AfterReturning(pointcut = "servicePointcut()", returning = "result")
    public void afterReturningAdvice(JoinPoint joinPoint, Object result) {
        String methodName = joinPoint.getSignature().getName();
        System.out.println("【后置通知】方法 " + methodName + " 执行完成");
        System.out.println("【后置通知】返回值：" + result);
    }
    
    /**
     * 异常通知
     */
    @AfterThrowing(pointcut = "servicePointcut()", throwing = "ex")
    public void afterThrowingAdvice(JoinPoint joinPoint, Exception ex) {
        String methodName = joinPoint.getSignature().getName();
        System.out.println("【异常通知】方法 " + methodName + " 发生异常");
        System.out.println("【异常通知】异常信息：" + ex.getMessage());
    }
    
    /**
     * 环绕通知 - 统计方法执行时间
     */
    @Around("servicePointcut()")
    public Object aroundAdvice(ProceedingJoinPoint joinPoint) throws Throwable {
        String methodName = joinPoint.getSignature().getName();
        
        long startTime = System.currentTimeMillis();
        System.out.println("【环绕通知】方法 " + methodName + " 开始执行");
        
        // 执行目标方法
        Object result = joinPoint.proceed();
        
        long endTime = System.currentTimeMillis();
        System.out.println("【环绕通知】方法 " + methodName + " 执行完成");
        System.out.println("【环绕通知】执行时间：" + (endTime - startTime) + "ms");
        System.out.println("================================");
        
        return result;
    }
}