import { redirect } from 'next/navigation'

// Everything the old features page said now lives on the home page.
export default function FeaturesPage() {
  redirect('/#how-it-works')
}
