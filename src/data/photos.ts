// Stock photos from Pexels. Replace with your own: put files in public/images and use '/images/name.jpg'.
const px = (id: number, slug = '', w = 1200) => `https://images.pexels.com/photos/${id}/${slug || `pexels-photo-${id}`}.jpeg?auto=compress&cs=tinysrgb&w=${w}`
export const hero = px(13458422, '', 1920)
export const exteriors = [px(6421786), px(5454200), px(2313052)]
export const interiors = [px(8134754), px(7031578), px(7031410)]
export const landPhoto = px(13901050)
export const visitPhoto = px(7031591)
