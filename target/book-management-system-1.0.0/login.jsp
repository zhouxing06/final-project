<%@ page contentType="text/html;charset=UTF-8" language="java" pageEncoding="UTF-8" %>
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>图书管理系统 - 登录</title>
    <link rel="stylesheet" href="css/style.css">
</head>
<body>
    <div class="login-container">
        <div class="login-box">
            <h2>图书管理系统</h2>
            <form id="loginForm">
                <div class="form-group">
                    <label>用户名：</label>
                    <input type="text" id="username" name="username" required>
                </div>
                <div class="form-group">
                    <label>密码：</label>
                    <input type="password" id="password" name="password" required>
                </div>
                <div class="form-group">
                    <button type="submit" class="btn-primary">登录</button>
                </div>
                <div class="form-group">
                    <a href="register.jsp" class="link">还没有账号？立即注册</a>
                </div>
            </form>
            <div id="message" class="message"></div>
        </div>
    </div>

    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script>
        $(document).ready(function() {
            $('#loginForm').submit(function(e) {
                e.preventDefault();
                
                var username = $('#username').val();
                var password = $('#password').val();
                
                $.ajax({
                    url: 'user/login',
                    type: 'POST',
                    data: {
                        username: username,
                        password: password
                    },
                    success: function(result) {
                        if (result.success) {
                            $('#message').css('color', 'green').text(result.message);
                            setTimeout(function() {
                                window.location.href = 'index.jsp';
                            }, 1000);
                        } else {
                            $('#message').css('color', 'red').text(result.message);
                        }
                    },
                    error: function() {
                        $('#message').css('color', 'red').text('登录失败，请稍后重试');
                    }
                });
            });
        });
    </script>
</body>
</html>