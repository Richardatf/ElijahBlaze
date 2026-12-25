/** The author supplied this Amazon listing for Book I. No retail facts are inferred. */
export const beneathEdenAmazonUrl = "https://www.amazon.com/Beneath-Eden-Elijah-Blaze-Saga/dp/B0HX7ZS7TH";

export default function BeneathEdenAmazonLink({ className = "button secondary-amazon" }: { className?: string }) {
  return <a className={className} href={beneathEdenAmazonUrl}>View Beneath Eden on Amazon <span aria-hidden="true">↗</span></a>;
}
