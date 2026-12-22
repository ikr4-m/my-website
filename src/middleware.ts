import { defineMiddleware } from 'astro:middleware'

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url
  if (pathname === '/error' || pathname.startsWith('/api/')) return next()

  const response = await next()

  if (response.status >= 400) {
    const acc = context.request.headers.get('accept') ?? ''
    const contentType = response.headers.get('content-type') ?? ''
    if (!acc.includes('text/html') || contentType.includes('application/json')) return response

    context.locals.errorStatus = response.status
    const errRes = await next('/error')
    return new Response(errRes.body, {
      status: response.status,
      statusText: response.statusText,
      headers: errRes.headers
    })
  }

  return response
})
