/* eslint-disable react/no-unknown-property */
import CONFIG from './config'
import { themeConsoleStyle } from '@/lib/themeConsoleStyle'
/**
 * 此处样式只对当前主题生效
 * 此处不支持tailwindCSS的 @apply 语法
 * @returns
 */
const Style = () => {
  return (
    <style jsx global>{`
      @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&display=swap');
      // 底色
      body {
        background-color: #eeedee;
      }
      .dark body {
        background-color: black;
      }

      // 菜单下划线动画
      #theme-next .menu-link {
        text-decoration: none;
        background-image: linear-gradient(#4e80ee, #4e80ee);
        background-repeat: no-repeat;
        background-position: bottom center;
        background-size: 0 2px;
        transition: background-size 100ms ease-in-out;
      }
      #theme-next .menu-link:hover {
        background-size: 100% 2px;
        color: #4e80ee;
      }

      
      // 文章正文统一排版：拉开字体对比
      #theme-next #article-wrapper .notion {
        font-size: 16px;
        line-height: 1.8;
        color: #3f4756;
        overflow-wrap: break-word;
        letter-spacing: normal;
      }
      .dark #theme-next #article-wrapper .notion {
        color: #c9ced6;
      }
      #theme-next .notion-h1,
      #theme-next .notion-h2,
      #theme-next .notion-h3 {
        color: #111827;
        letter-spacing: -0.01em;
        line-height: 1.35;
      }
      .dark #theme-next .notion-h1,
      .dark #theme-next .notion-h2,
      .dark #theme-next .notion-h3 {
        color: #f3f4f6;
      }
      #theme-next .notion-h1 {
        font-size: 1.55em;
        font-weight: 800;
        margin-top: 1.5em;
        margin-bottom: 0.55em;
        padding-bottom: 0.3em;
        border-bottom: 2px solid rgba(78, 128, 238, 0.35);
      }
      #theme-next .notion-h2 {
        font-size: 1.38em;
        font-weight: 800;
        margin-top: 1.65em;
        margin-bottom: 0.55em;
        padding-left: 0.55em;
        border-left: 4px solid #4e80ee;
      }
      #theme-next .notion-h3 {
        font-size: 1.12em;
        font-weight: 700;
        margin-top: 1.25em;
        margin-bottom: 0.4em;
      }
      #theme-next #article-wrapper .notion strong,
      #theme-next #article-wrapper .notion b {
        color: #111827;
        font-weight: 700;
        letter-spacing: normal;
      }
      .dark #theme-next #article-wrapper .notion strong,
      .dark #theme-next #article-wrapper .notion b {
        color: #ffffff;
      }
      #theme-next .notion-text {
        margin: 0.6em 0 !important;
        padding: 0 !important;
      }
      #theme-next #article-wrapper .notion a.notion-link {
        color: #2563eb !important;
        opacity: 1;
        font-weight: 500;
        border-bottom: none !important;
        text-decoration: underline;
        text-underline-offset: 3px;
        text-decoration-color: rgba(37, 99, 235, 0.45);
      }
      .dark #theme-next #article-wrapper .notion a.notion-link {
        color: #7aa7ff !important;
        text-decoration-color: rgba(122, 167, 255, 0.5);
      }
      #theme-next .notion-inline-code {
        background: rgba(78, 128, 238, 0.1);
        color: #1e40af;
        font-size: 0.88em;
        padding: 0.1em 0.38em;
        border-radius: 5px;
      }
      .dark #theme-next .notion-inline-code {
        background: rgba(122, 167, 255, 0.16);
        color: #a8c4ff;
      }
      #theme-next .notion-list li {
        margin: 0.35em 0;
      }
      #theme-next .notion-list li::marker {
        color: #4e80ee;
        font-weight: 700;
      }
      #theme-next .notion-simple-table {
        font-size: 0.92em;
        margin: 0.9em 0;
        width: 100%;
        display: table !important;
        white-space: normal !important;
        table-layout: fixed;
      }
      #theme-next .notion-simple-table col:first-child {
        width: 26% !important;
      }
      #theme-next .notion-simple-table col:last-child {
        width: 74% !important;
      }
      #theme-next .notion-simple-table td,
      #theme-next .notion-simple-table th {
        padding: 0.5em 0.75em;
        border: 1px solid rgba(128, 128, 128, 0.25) !important;
        vertical-align: top;
        word-break: break-word;
      }
      #theme-next .notion-simple-table td:first-child,
      #theme-next .notion-simple-table th:first-child {
        width: 26% !important;
        min-width: 0 !important;
        max-width: 26% !important;
        font-weight: 700;
        color: #111827;
        white-space: nowrap;
      }
      #theme-next .notion-simple-table td:last-child,
      #theme-next .notion-simple-table th:last-child {
        width: 74% !important;
      }
      .dark #theme-next .notion-simple-table td:first-child,
      .dark #theme-next .notion-simple-table th:first-child {
        color: #f3f4f6;
      }
      #theme-next .code-toolbar .toolbar-item button,
      #theme-next .code-toolbar .toolbar-item span {
        font-size: 11px;
        line-height: 1.4;
      }
      #theme-next .code-toolbar .toolbar {
        opacity: 1 !important;
      }
      #theme-next .code-toolbar .toolbar-item button,
      #theme-next .code-toolbar .toolbar-item span {
        color: #e5e7eb !important;
        background: rgba(0, 0, 0, 0.55) !important;
        padding: 2px 8px;
        border-radius: 6px;
      }
      #theme-next .notion-quote {
        border-left: 4px solid #4e80ee;
        border-radius: 0 8px 8px 0;
        margin: 0.9em 0;
        color: #111827;
      }
      .dark #theme-next .notion-quote {
        color: #f3f4f6;
      }

      ${themeConsoleStyle('next', CONFIG)}
  `}</style>
  )
}

export { Style }
