---
title: 'LifeWeekly #14 — Weekly report for the 30th week of 2025'
date: 2025-05-30 18:27:32+08:00
draft: false
featured: true
categories:
- Weekly
series:
- Weekly Report
series_order: 14
tags:
- weekly
summary: Weekly report for the 30th week in 2025 (total 14th issue), summary for May 2025
---
#LifeWeekly #14 - 30th Weekly Report 2025

Keywords: body adjustment, life planning

## Hiking

First I went to Zhongba Forest, then to a tea plantation, and bought a DJI Action. Hiking can really change your brain. I found that hiking and meditation are similar in approach and effect. I liken meditation to clearing the context. Traveling also changes my brain, exposes me to new things, forgets the worries of work, and reduces information noise.

## Read

It took me two months to finally finish reading Musk's biography. The most surprising part of reviewing the book here is actually that Musk's Paypal was not known to have been involved at all at the beginning. On the contrary, the various bizarre Twitter disturbances that followed were not surprising. After all, they were tracked online in real time at the time.

"**The Boron Letters**" "The Boron Letters" is Gary Halbert's plan to pass on the experience he has learned throughout his life (46 years) through a series of letters. It is rich in a lot of sales and marketing skills and knowledge, but the author has not absorbed it yet. Here I only summarize some life and learning experiences.

- One hour of walking, jogging or running every day
  - It is recommended to do it immediately after getting up, go out for 30 minutes and then return for a total of one hour.
  - Benefits:
    - Cleanse your body and mind, leaving you full of energy and clear thinking throughout the day.
    - Can produce positive "healthy addiction" (positive addiction) and make people continue to stick to it.
    - The brain secretes "survival chemicals" (beta-endorphins and norepinephrine) after 40 minutes, which act like natural stimulants.

- **"Try anything difficult at least twice."**

- Spend more energy doing "important but not urgent" things every day and proactively avoid future emergencies.

- Importance of fruits:
  - Eat at least three servings of fruit (banana, apple or orange) every day.
  - Breakfast does not need to be rich. It is recommended to eat two servings of fruit before and after exercise in the morning, and one serving before noon.
  - Fruits are rich in potassium, vitamins and pectin, which help remove waste from the body and maintain good body functions.

- Fiber-rich breakfast cereals:
  - It is recommended to eat at least one bowl of high-fiber wheat bran cereal breakfast every day, such as the Grapenuts brand on the market.
  - Recommended books on healthy eating:
    - The Miracle of Fasting by Paul Bragg
    - "Are you confused?" 》(Are You Confused?) Author: Paulo Airola

- **Do not argue easily with others, actions speak louder than words**

- If you stop every time you feel uncomfortable, that's a lack of discipline; but if you keep pushing, that's stupid.

## Speech

> If we make a decision not because of how good the prospects are, but because of how bad the current situation is, then the decision will most likely be hasty.

> The individual does not really know what is worthy of desire. He uses the language of others. We desire to be the object of desire by others and desire to determine the value of existence in the desire structure of others.

## Knowledge points

### Cross domain

I saw a common question that I have always seen but cannot explain clearly, so I will summarize it here.

1. What is cross-domain?
   - First of all, cross-domain will only appear in the browser environment. When the domain name of the page itself is different from the address requested by your interface, it is cross-domain. So why is cross-domain a problem? Because the browser will block requests in this case.

2. How to solve it?
   - For the backend, you only need to modify the corresponding header field to allow access. Use the response header `Access-Control-Allow-Origin` to handle this.

### Implementation of hash table

#### 1. What is a hash table?

Hash Table is an efficient and practical data structure used to store unordered key-value pairs. Its key features are:

- Each key is unique.
- Through keys, the corresponding value can be quickly retrieved, updated or deleted within **O(1)** time complexity.

#### 2. Implementation principle of hash table

Hash tables usually use arrays to store data. The implementation process is as follows:

- Use a **hash function** to map keys to array indices (subscripts).
- Quickly access the corresponding data through the index of the array.

#### 3. How to resolve hash collisions?

A hash conflict occurs when two different keys produce the same index position after being calculated by a hash function. Common solutions include:

- **Open Addressing** (Open Addressing)
  - Specific methods include:
    -Linear Probing
    - Quadratic Probing
    -Double Hashing

- **Chain Address Method** (Separate Chaining)
  - Each position in the array stores a linked list, and conflicting elements are mounted on this linked list.

The implementation of each language is slightly different, for example:

- Java initially adopted the chain address method, and later introduced red-black trees to optimize linked list nodes with high frequency conflicts.
- JavaScript engines each use different strategies, usually the chain address method.
- The Go language uses a strategy that combines open addressing with overflow buckets to handle conflicts efficiently.

There are exceptions. A previous project implemented a hash table that does not allow conflicts. The reason is that resolving conflicts must cost access. For the sake of extreme speed, conflicts are not allowed.

## Three Prides

- Use the Android tool "LOOP" to consistently establish new habits (cooking, LeetCode, memorizing vocabulary).

- Re-examine Go learning and clarify interface concepts that you didn’t understand before:

  > Go interface notes 📝
  >
  > Interface ≠ concrete type, but a collection of methods.
  > As long as a type implements the methods required by the interface, it automatically satisfies the interface.
  > For example, the io.Writer interface requires the implementation of the Write method:
  > → Files, terminals, and network connections all implement Write, so they can all be used as Writers.
  > An interface is an abstraction that focuses on "what you can do" rather than "who you are".
  >
  > Key:
  >
  > - No need to explicitly declare which interface to implement
  > - Interfaces make code more flexible and extensible

- Maintain reflection, proactively seek optimization, and continue to enhance self-driving capabilities.

## 🎵 Music

There is a dark horse "Year of the Dragon" recently, which was released by a newcomer Hua Yunlong. There is a whole song in the short video that has been popular for a long time, called "Ten Men and Nine Hemorrhoids", but because it has become popular and you pay attention to this album, you will feel different. He really has something, ideas and content. The song that I feel the most deeply about is "One Night in Zaozhuang". It is obvious that this song is inspired by the previous song "One Night in Chengdu" by Mac. However, compared to the feasting and feasting in Chengdu, One Night in Zaozhuang seems to be a lot more sophisticated, but it is all about life. The dialect and the whole routine make him stand out, but it's the real ability that makes him stand.
