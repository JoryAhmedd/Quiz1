import classes from './page.module.css';

export default function HomePage() {
  return (
    <section className={classes['container']}>
      <h1 className={classes['welcome']}>Welcome to JO Blog!</h1>
      <p className={classes['info']}>Discover articles, tips, and tutorials.</p>
    </section>
  )
}