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

      
      // 文章正文统一排版
      #theme-next .notion-page-content {
        font-size: 16px;
        line-height: 1.85;
      }
      #theme-next .notion-h1 {
        font-size: 1.5em;
        font-weight: 700;
        margin-top: 1.6em;
        margin-bottom: 0.6em;
        padding-bottom: 0.3em;
        border-bottom: 1px solid rgba(128, 128, 128, 0.2);
      }
      #theme-next .notion-h2 {
        font-size: 1.25em;
        font-weight: 700;
        margin-top: 1.4em;
        margin-bottom: 0.5em;
      }
      #theme-next .notion-h3 {
        font-size: 1.1em;
        font-weight: 600;
        margin-top: 1.2em;
        margin-bottom: 0.4em;
      }
      #theme-next .notion-text {
        margin: 0.55em 0 !important;
        padding: 0 !important;
      }
      #theme-next .notion-simple-table {
        font-size: 0.92em;
        margin: 0.8em 0;
      }
      #theme-next .notion-simple-table td {
        padding: 0.45em 0.7em;
        border: 1px solid rgba(128, 128, 128, 0.25) !important;
      }
      #theme-next .notion-quote {
        border-left-width: 3px;
        border-radius: 0 8px 8px 0;
        margin: 0.8em 0;
      }

      ${themeConsoleStyle('next', CONFIG)}
  `}</style>
  )
}

export { Style }
