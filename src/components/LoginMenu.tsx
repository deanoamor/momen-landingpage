export default function LoginMenu({ tone = 'lime' }: { tone?: 'lime' | 'dark' }) {
  return (
    <a className={tone === 'dark' ? 'lg-btn lg-dark' : 'lg-btn'} href="https://business.momen.co/login" target="_blank" rel="noopener noreferrer">
      Login Momen
    </a>
  )
}
