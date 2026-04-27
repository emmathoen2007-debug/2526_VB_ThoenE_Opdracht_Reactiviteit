export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-4xl space-y-5 sm:space-y-6">
      <h1 className="text-2xl font-bold sm:text-3xl">About Us</h1>
      <p className="text-sm text-gray-700 sm:text-base">
        We are a company dedicated to providing the best solutions for your needs. 
        Our team is passionate about creating modern, scalable, and user-friendly applications.
      </p>
      <ul className="list-disc space-y-2 pl-5 text-sm text-gray-700 sm:text-base">
        <li>Innovative technology</li>
        <li>Professional team</li>
        <li>Customer satisfaction</li>
      </ul>
    </main>
  )
}
