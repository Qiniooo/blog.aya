import { siteConfig } from '@/lib/config'
import SmartLink from '@/components/SmartLink'

const Logo = props => {
  const { className } = props
  return (
    <SmartLink href='/' passHref legacyBehavior>
      <div
        className={
          'flex flex-col justify-center items-center cursor-pointer bg-white dark:bg-[#202124] space-y-1 py-3 px-4 ' +
          className
        }>
        <div
          data-aos='fade-down'
          data-aos-duration='500'
          data-aos-once='true'
          data-aos-anchor-placement='top-bottom'
          className='text-3xl font-semibold tracking-[0.05em] text-[#1a1a1b] dark:text-white logo'>
          {' '}
          {siteConfig('TITLE')}<span className='text-[#4285f4] dark:text-[#8ab4f8]'>.</span>
        </div>
        <div
          data-aos='fade-down'
          data-aos-duration='500'
          data-aos-delay='300'
          data-aos-once='true'
          data-aos-anchor-placement='top-bottom'
          className='text-[11px] tracking-[0.12em] whitespace-nowrap text-[#70757a] dark:text-[#9aa0a6] text-center'>
          {' '}
          {siteConfig('DESCRIPTION')}
        </div>
      </div>
    </SmartLink>
  )
}
export default Logo
