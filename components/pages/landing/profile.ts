// The email link and the photo stay hidden while these are empty.
export const profile = {
  magnolia: 'https://www.magnolia-cms.com/',
  github: 'https://github.com/donganhhanoi1110',
  systemDesign: 'https://systemdesign.maxxx.dev',
  kidhub: 'https://kid.maxxx.dev',
  fairyTale: 'https://fairytale.maxxx.dev',
  email: 'maxxn9x@gmail.com',
  // A file in /public
  photo: '/maxx.webp',
}

export const jobs: {
  year: string
  company: string
  url?: string
  text: string
}[] = [
  {
    year: '2020',
    company: 'Magnolia CMS',
    url: profile.magnolia,
    text: 'Content platforms for large companies, including the Swiss Re websites. Modules, performance, security and Kubernetes.',
  },
  {
    year: '2018',
    company: 'Aleph Labs',
    text: 'Senior Java developer. Backend of the MTL Click app for Muang Thai Life Assurance.',
  },
  {
    year: '2015',
    company: 'DXC Technology',
    text: 'Java software that helps lenders keep homeowners in their homes, with half a year on site in the US.',
  },
]
