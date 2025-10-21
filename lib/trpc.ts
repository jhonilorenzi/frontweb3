import { createTRPCNext } from '@trpc/next';
import { httpBatchLink } from '@trpc/client';


export const trpc = createTRPCNext<any>({
  config() {
    return {
      links: [
        httpBatchLink({
          url: `${process.env.NEXT_PUBLIC_API_URL}:${process.env.PORT}`
        }),
      ],
    };
  },
  ssr: false,
});