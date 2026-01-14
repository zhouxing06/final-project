<%@ page contentType="text/html;charset=UTF-8" language="java" pageEncoding="UTF-8" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jsp/jstl/core" %>
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>图书管理系统 - 首页</title>
    <link rel="stylesheet" href="css/style.css">
    <style>
        /* ============ 基础布局样式 ============ */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: "Microsoft YaHei", Arial, sans-serif;
            background: #f5f5f5;
        }

        .container {
            display: flex;
            flex-direction: column;
            height: 100vh;
        }

        /* ============ 头部样式 ============ */
        .header {
            background: #007bff;
            color: white;
            padding: 15px 30px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            flex-shrink: 0;
        }

        .header h1 {
            margin: 0;
            font-size: 24px;
        }

        .user-info {
            display: flex;
            align-items: center;
            gap: 15px;
        }

        .btn-logout {
            background: #dc3545;
            color: white;
            padding: 8px 16px;
            border-radius: 4px;
            text-decoration: none;
            transition: background 0.3s;
        }

        .btn-logout:hover {
            background: #c82333;
        }

        /* ============ 主内容区域 ============ */
        .main-content {
            display: flex;
            flex: 1;
            overflow: hidden;
        }

        /* ============ 侧边栏样式 ============ */
        .sidebar {
            width: 250px;
            background: #f8f9fa;
            border-right: 1px solid #dee2e6;
            overflow-y: auto;
            flex-shrink: 0;
        }

        .menu {
            list-style: none;
            padding: 0;
            margin: 0;
        }

        .menu li {
            border-bottom: 1px solid #e0e0e0;
        }

        .menu li a {
            display: block;
            padding: 12px 20px;
            color: #333;
            text-decoration: none;
            transition: all 0.3s;
            font-size: 14px;
        }

        .menu li a:hover {
            background: #007bff;
            color: white;
            padding-left: 25px;
        }

        .menu-header {
            color: #999;
            padding: 8px 20px;
            font-size: 12px;
            font-weight: bold;
            background: #e9ecef;
            margin-top: 5px;
        }

        /* ============ 内容区域样式 ============ */
        .content {
            flex: 1;
            padding: 20px;
            overflow-y: auto;
            background: #fff;
        }

        /* ============ 面板样式 ============ */
        .panel {
            background: white;
            padding: 20px;
            border-radius: 5px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .panel h2 {
            margin: 0 0 20px 0;
            padding: 0 0 10px 0;
            font-size: 24px;
            color: #333;
            border-bottom: 2px solid #007bff;
            white-space: normal;
            word-wrap: break-word;
            line-height: 1.4;
        }

        /* ============ 表格样式 ============ */
        .table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
        }

        .table th,
        .table td {
            padding: 12px;
            text-align: left;
            border-bottom: 1px solid #ddd;
        }

        .table th {
            background: #f5f5f5;
            font-weight: bold;
            color: #333;
        }

        .table tbody tr:hover {
            background: #f9f9f9;
        }

        /* ============ 按钮样式 ============ */
        .btn {
            padding: 8px 16px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            margin-right: 5px;
            font-size: 14px;
            transition: all 0.3s;
        }

        .btn-primary {
            background: #007bff;
            color: white;
        }

        .btn-primary:hover {
            background: #0056b3;
        }

        .btn-secondary {
            background: #6c757d;
            color: white;
        }

        .btn-secondary:hover {
            background: #545b62;
        }

        .btn-danger {
            background: #dc3545;
            color: white;
        }

        .btn-danger:hover {
            background: #c82333;
        }

        .btn-success {
            background: #28a745;
            color: white;
        }

        .btn-success:hover {
            background: #218838;
        }

        .btn-warning {
            background: #ffc107;
            color: black;
        }

        .btn-warning:hover {
            background: #e0a800;
        }

        .btn-sm {
            padding: 4px 8px;
            font-size: 12px;
        }

        /* ============ 表单样式 ============ */
        .form-group {
            margin-bottom: 15px;
        }

        .form-group label {
            display: inline-block;
            width: 120px;
            font-weight: bold;
            vertical-align: top;
        }

        .form-group input,
        .form-group textarea,
        .form-group select {
            width: calc(100% - 140px);
            padding: 8px;
            border: 1px solid #ddd;
            border-radius: 4px;
            font-family: inherit;
        }

        .form-group textarea {
            resize: vertical;
        }

        .form-group small {
            display: block;
            margin-left: 120px;
            color: #666;
            font-size: 12px;
        }

        /* ============ 消息提示框样式 ============ */
        .message-box {
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 25px;
            border-radius: 5px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
            z-index: 9999;
            animation: slideIn 0.3s ease-out;
            font-size: 14px;
        }

        .message-box.success {
            background: #4CAF50;
            color: white;
        }

        .message-box.error {
            background: #f44336;
            color: white;
        }

        @keyframes slideIn {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        /* ============ 评论相关样式 ============ */
        .review-item {
            padding: 15px;
            border: 1px solid #e0e0e0;
            border-radius: 5px;
            margin-bottom: 10px;
            background: #fff;
        }

        .review-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 10px;
        }

        .rating-stars {
            font-size: 18px;
            color: #FFD700;
        }

        .review-date {
            color: #999;
            font-size: 12px;
        }

        .review-content {
            line-height: 1.6;
            color: #333;
        }

        .rating-summary {
            background: #f5f5f5;
            padding: 15px;
            border-radius: 5px;
            margin-bottom: 20px;
        }

        .rating-summary p {
            margin: 5px 0;
        }

        /* ============ 公告卡片样式 ============ */
        .announcement-card {
            background: white;
            padding: 20px;
            margin-bottom: 15px;
            border-radius: 5px;
            border-left: 4px solid #007bff;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            transition: all 0.3s;
            cursor: pointer;
        }

        .announcement-card:hover {
            box-shadow: 0 4px 8px rgba(0,0,0,0.15);
            transform: translateY(-2px);
        }

        .announcement-card.top {
            border-left-color: #dc3545;
            background: #fff5f5;
        }

        .announcement-title {
            font-size: 18px;
            font-weight: bold;
            color: #333;
            margin-bottom: 10px;
            display: flex;
            align-items: center;
        }

        .badge-top {
            background: #dc3545;
            color: white;
            padding: 2px 8px;
            border-radius: 3px;
            font-size: 12px;
            margin-right: 10px;
        }

        .announcement-meta {
            color: #999;
            font-size: 12px;
            margin-bottom: 10px;
        }

        .announcement-content {
            color: #666;
            line-height: 1.6;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
        }

        /* ============ 响应式设计 ============ */
        @media (max-width: 768px) {
            .sidebar {
                width: 200px;
            }

            .table {
                font-size: 12px;
            }

            .table th,
            .table td {
                padding: 8px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <!-- 头部 -->
        <div class="header">
            <h1>📚 图书管理系统</h1>
            <div class="user-info">
                <span>欢迎，${sessionScope.loginUser.username}</span>
                <a href="user/logout" class="btn-logout">注销</a>
            </div>
        </div>

        <!-- 主内容 -->
        <div class="main-content">
            <!-- 侧边栏菜单 -->
            <div class="sidebar">
                <ul class="menu">
                    <!-- 通用菜单 -->
                    <li><a href="#" onclick="showAnnouncements()">📢 系统公告</a></li>
                    <li><a href="#" onclick="showBooks()">📚 图书列表</a></li>
                    <li><a href="#" onclick="showMyRecords()">📖 我的借阅</a></li>
                    
                    <!-- 普通用户专属菜单 -->
                    <c:if test="${sessionScope.loginUser.roleId == 2}">
                        <li><a href="#" onclick="showMyReservations()">📌 我的预约</a></li>
                    </c:if>
                    
                    <!-- 管理员专属菜单 -->
                    <c:if test="${sessionScope.loginUser.roleId == 1}">
                        <li class="menu-header">管理功能</li>
                        <li><a href="#" onclick="showAllRecords()">📋 所有借阅</a></li>
                        <li><a href="#" onclick="showOverdueRecords()">⏰ 逾期记录</a></li>
                        <li><a href="#" onclick="showUserManage()">👥 用户管理</a></li>
                        
                        <li class="menu-header">库存管理</li>
                        <li><a href="#" onclick="showInventoryManage()">📦 图书入库</a></li>
                        <li><a href="#" onclick="showInventoryList()">📊 入库记录</a></li>
                        
                        <li class="menu-header">预约与评论</li>
                        <li><a href="#" onclick="showReservationManage()">🔔 预约管理</a></li>
                        <li><a href="#" onclick="showReviewManage()">💬 评论管理</a></li>
                        
                        <li class="menu-header">系统管理</li>
                        <li><a href="#" onclick="showAnnouncementManage()">📢 公告管理</a></li>
                    </c:if>
                </ul>
            </div>

            <!-- 内容区域 -->
            <div class="content">
                <div id="content">
                    <!-- 默认显示公告列表 -->
                </div>
            </div>
        </div>
    </div>

    <!-- JavaScript -->
    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>
    <script src="js/main.js" charset="UTF-8"></script>
    <script>
        // 页面加载完成后，默认显示公告列表
        $(document).ready(function() {
            showAnnouncements();
        });
    </script>
</body>
</html>
