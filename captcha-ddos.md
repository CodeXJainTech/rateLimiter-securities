Our server is still vulnerable to DDoS

Though DDoS is rarely used for password reset, it is usually used to choke a server
 
Why do attackers to DDoS - 
  To charge ransom because the service remains down until DDoS is lifted
  On sneaker drop events/NFT mints where the faster the request reaches the server the better
 
How can you save your reset password endpoint?
  You can implement logic that only 3 resets are allowed per email sent out
  You can implement captcha logic

Captchas are a great-sh solution to making sure the request was sent by a human and not by a machine
There are various freely available captchas, Cloudflare Turnstile is one of them
