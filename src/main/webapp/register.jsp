<%@ page contentType="text/html;charset=UTF-8" language="java" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>图书管理系统 - 注册</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <div class="login-container">
        <div class="login-box">
            <h2>用户注册</h2>
            <form id="registerForm">
                <div class="form-group">
                    <label>用户名：</label>
                    <input type="text" id="username" name="username" required>
                </div>
                <div class="form-group">
                    <label>密码：</label>
                    <input type="password" id="password" name="password" required>
                </div>
                <div class="form-group">
                    <label>确认密码：</label>
                    <input type="password" id="confirmPassword" required>
                </div>
                <div class="form-group">
                    <label>邮箱：</label>
                    <input type="email" id="email" name="email" required>
                </div>
                <div class="form-group">
                    <label>手机：</label>
                    <input type="text" id="phone" name="phone" required>
                </div>
                <div class="form-group">
                    <button type="submit" class="btn-primary">注册</button>
                </div>
                <div class="form-group">
                    <a href="login.jsp" class="link">已有账号？立即登录</a>
                </div>
            </form>
            <div id="message" class="message"></div>
        </div>
    </div>

    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script>
        $(document).ready(function() {
            $('#registerForm').submit(function(e) {
                e.preventDefault();
                
                var password = $('#password').val();
                var confirmPassword = $('#confirmPassword').val();
                
                if (password !== confirmPassword) {
                    $('#message').css('color', 'red').text('两次密码不一致');
                    return;
                }
                
                var userData = {
                    username: $('#username').val(),
                    password: password,
                    email: $('#email').val(),
                    phone: $('#phone').val()
                };
                
                $.ajax({
                    url: 'user/register',
                    type: 'POST',
                    contentType: 'application/json',
                    data: JSON.stringify(userData),
                    success: function(result) {
                        if (result.success) {
                            $('#message').css('color', 'green').text(result.message);
                            setTimeout(function() {
                                window.location.href = 'login.jsp';
                            }, 1500);
                        } else {
                            $('#message').css('color', 'red').text(result.message);
                        }
                    },
                    error: function() {
                        $('#message').css('color', 'red').text('注册失败，请稍后重试');
                    }
                });
            });
        });
    </script>
</body>
</html>