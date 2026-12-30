import ButtonLink from '../components/common/ButtonLink'
import FloralDivider from '../components/common/FloralDivider'
import HouseCrest from '../components/common/HouseCrest'
import { usePageMeta } from '../hooks/usePageMeta'

/** A quiet antechamber for lost visitors and pages that fail to open. */
export default function Room({ name, plain, message, action }) {
  usePageMeta(plain ? `${name} / ${plain}` : name)

  return (
    <section className="flex min-h-svh flex-col items-center justify-center px-6 pt-32 pb-24 text-center">
      <HouseCrest className="h-36 w-auto" />
      <h1 className="mt-8 text-[clamp(2.75rem,2rem+3vw,4.75rem)] leading-none font-medium">
        {name}
        {plain && <span className="mt-3 block font-label text-lg font-normal">{plain}</span>}
      </h1>
      <FloralDivider className="my-7" />
      <p className="mb-9 max-w-md text-mocha">{message}</p>
      {action ?? <ButtonLink to="/">Return to the Grand Hall</ButtonLink>}
    </section>
  )
}
