import React from 'react'
import Card from './components/card'

const App = () => {

const jobOpenings = [
  {
    brandLogo: "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/master/w_1604,h_802,c_limit/google-logo.jpg",
    name: "Google",
    datePosted: "3 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$58/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "data:image/webp;base64,UklGRrgDAABXRUJQVlA4TKsDAAAv68AkAAUF2raOR9Jr27Zt27Zt291jtW3btm3b7rTKZow3yv+nVt6633gi+j8B/L///xZvi3GoUvDTcxu/f6ZGL3aMLUNEe1To9bzm9Ls7XMpjW1OD3B5i1Q1rShovqM410vxUbWz7SXMhf6Wx7c6qbViE0pwpQdr3OlXmZXXSnuk+K2x4P9L5VbjKHCadyY+zwoaS3lFhKjNNT8EzrLBm0jvZoTI79TQIZJVtqucVq2xwIR3XWGmPZ9J2idX2J9Ja9jor7ggNSce9YdXt767d7khW3n6/13q/gRV4AlGWDotu+7MSx4aERJrsrJx2Y9CTk9s27L79yWjTot1pjbi95tseLVv2nrz6io/RDlvMu1NflCC3ecYeNUTpc4U+3dCeNJf58YqPA7GIyz+mIp1Zvj5lcGoyPtvfmzxYdtszK1qm81+TR9uuuBnlxuf4jCrk4YorPmD14af85OnKI5Ze+RD0ev/kHtkpDtsecwF1oQ7FaZkGzerkpjjOOx2nfSRhF5SWkoxNrQjZ15OU42LxcexOKkbKRbHwXCxCcrb7gM7HLiTngFdWcMxLSM75Jkb3Psm5huGNHiVGop2M732SMvkqO0D9xfg6ivH1ISnbvWOAF0mRaw8jnE+KPk6E3pGQeS4zwmukaMkQ95RiL0TOWlKYIfpYQYhqDPHVwkLMw2hPNiFOY7QgnhCfMJpOQoZi9L0U4Rh9q1RfSxGK0TdSBGP0gxSvMJotxXaMliUXYhBGu7MKkRyjK4WEIANEL8pIMQ2ikKpSVAtHiBtKkXQlRIOkoMYGhDaLQT9ZAXomR+HjAFnkoLpP8OHGclCDQHyWCkLlTfB8kIToEzqunKLQESM2PEsW+uaFA5pHwlCtVS+QCWsiDFEnJzC2TeJMcQHDj7NK84aRjfpRmJ6R0PDpxLIcdmITMEiUegYGd1s6SZZb0fFrLUiVOwzv6pRyTHbhY6siRo37DPBpMWYxxG2FqBmE0dvEMuxjkDeL0ItRjhgogQ9M/Lii9x1noE943bdGpBwLvKzJJ4bat49XFb/GYD8t5EXpN9jR4hte9H0U473NazrEMuCORd7iYsgdaz2To2y7kVPmT5/Us2q+tB5pwqjbtuXVVarXsscWduu3v19NXZkmmWFjPt9NW7MfLrLepwt6pNHUcpeRkf+0tY2bkuN3PGdP+hye0thNn3VvGH3D5S3Tvp+86vKTEPZ0zJtrJzYuX33khq+TFdAeGx1j4Ti2WSz8v///9g0A",
    name: "Apple",
    datePosted: "1 week ago",
    post: "iOS Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$82/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJCzmEkQzy11JIG8ltb_iYKKMPGzRG43wOwf2CFg4Z9mEOdBjMKo9UhDIR&s=10",
    name: "Meta",
    datePosted: "5 days ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$76/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCPjeZ-FjJ-FHOMlVO9c1ZtEPo8ypuNnRN1uCMugVyyA&s=10",
    name: "Amazon",
    datePosted: "2 weeks ago",
    post: "Backend Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$52/hr",
    location: "Chennai, India"
  },
  {
    brandLogo: "https://logos-world.net/wp-content/uploads/2020/09/Microsoft-Logo.png",
    name: "Microsoft",
    datePosted: "4 days ago",
    post: "Cloud Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$88/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6YQ9jGHlcCzsr903MD0k_3NjDU9XjKUpiwwUdoAi8Kg&s",
    name: "Netflix",
    datePosted: "10 days ago",
    post: "Full Stack Developer",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$95/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnzVOviVcRaYFMMrjFXN6UtlHTyK8TmEIeC19ES2xsgw&s=10",
    name: "NVIDIA",
    datePosted: "3 weeks ago",
    post: "AI Software Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$91/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0bRN_7Hg56n0I5MCMmUoJEUGOfHW0Rds4ve8aijW3UQ&s=10",
    name: "Adobe",
    datePosted: "6 days ago",
    post: "UI Engineer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$47/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8KbLtwgJpQM6SpyYgSYbLLMg-luS0GFMXRscL2RP2hg&s=10",
    name: "Intel",
    datePosted: "8 weeks ago",
    post: "Embedded Software Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$79/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAaeLsDkTNzsQIBdHs82ufmuUjzx2i5UJ0NV8n5vSXBA&s=10",
    name: "OpenAI",
    datePosted: "2 days ago",
    post: "Machine Learning Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$110/hr",
    location: "San Francisco, USA"
  }
];

  return (
    <div className='parent'>

      {jobOpenings.map(function(data){
        return  <Card company={data.name}
         pt={data.pay}
         lc={data.location}
         tg1={data.tag1}
         tg2={data.tag2}
         pc={data.post}
         dt={data.datePosted}
         logo={data.brandLogo}
        />
      })}
      
    
     
    </div>
  )
}

export default App
