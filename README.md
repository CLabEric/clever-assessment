Hello Clever team! I made this photo listing app with Next.js, Typescript, Pexels API, Tailwind CSS, and Jest for unit testing. 

## Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.


## Run Tests

```bash
npm run test
```


## Notes

1) To mock authentication I used localstorage. If you run this app locally you can clear this by running `localStorage.clear()` in your browser. This is unsecure due to XSS vulnerabilities.

For production readiness we should consider session vs JWT based authentication. These can lead to server side storage costs and adds a unique complexity to your app since it is critical to get right. For a simple use case like this I'd likely consider a 3rd party solution like OAuth. Simpler to implement and can give a seamless UX.

Also would put this state in React context vs useState. This is a cleaner pattern where we put global info like auth status that does not change often in a context and keep other state as local as possible.

2) The Pexel API key is hardcoded. I left it here for demo purposes that does not require you to set up a secret file to test my code. For prod we should move this to a `.env` for development and we should also put them in AWS Secrets Manager or similar solution.

3) We should have skeleton loaders for image cards for better UX and perceived performance

4) We should implement a custom component library to make sure all UI components are consistently pixel perfect. The way I did it here is still prone to human error as I go back and forth between Figma and code

5) Cleaner error handling. We can use error boundaries, user friendly error messages, image fallbacks and retry logic

6) performance optimizations. image caching, lazy loading, list virtualization, etc...