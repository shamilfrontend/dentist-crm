<template>
  <div class="blog-post">
    <img
      src="../../assets/images/blog/new_hardware.jpg"
      alt="img"
      class="blog-post__image"
    />
    <h2 class="blog-post__title">Мое новое железо на 2019-2020 г.</h2>
    <p class="blog-post__text">
      Lorem ipsum dolor sit amet, consectetur adipisicing elit. Consequuntur
      enim facere in necessitatibus perferendis quos sunt voluptate! Architecto
      consectetur fugiat numquam odit quam. Accusamus aliquam amet aperiam
      asperiores consequatur distinctio doloribus ducimus, eaque illum impedit
      inventore ipsa iste laudantium officiis perspiciatis recusandae temporibus
      vitae voluptates? Aut maxime recusandae sed! A accusamus accusantium animi
      assumenda atque autem consequatur cumque cupiditate dolore doloremque eius
      exercitationem fuga fugiat, fugit id incidunt iure laboriosam laborum
      magnam maxime nobis non optio praesentium quia quibusdam quidem quisquam
      ratione repellendus similique sunt ullam veritatis voluptate voluptates!
      Adipisci cumque delectus deserunt dicta dolor dolorum, est, hic, ipsa iure
      libero neque reprehenderit. Cumque distinctio quos similique voluptatum?
      Dicta iste nostrum perspiciatis qui similique! Accusamus dicta doloribus
      in incidunt ipsa qui quia rerum, velit voluptate voluptates? Ad asperiores
      deleniti dolorem fuga, fugiat illum labore magnam molestias nisi numquam
      odit praesentium quia repellat. Ad consectetur hic, ipsam numquam qui quia
      quos vero? Aliquam at cupiditate ea earum, esse est fugit impedit incidunt
      officiis perferendis, quidem tenetur ut veniam! Dignissimos iure labore
      libero nostrum ut. Distinctio eos fugit perspiciatis sed ullam. Deserunt
      dicta doloremque eaque laboriosam laudantium magnam nemo possimus
      praesentium reiciendis vel! Ad alias aliquam, debitis doloremque esse est
      expedita fugit minima nobis quasi, saepe sapiente sint tenetur veritatis
      voluptates. Error, sequi, tenetur? Aliquid autem culpa cumque debitis
      ducimus eos ex expedita, ipsa laboriosam laudantium magni natus numquam
      officiis quos recusandae vero vitae voluptatibus? A aperiam architecto
      atque autem beatae culpa deleniti distinctio harum impedit ipsa itaque
      labore laborum libero magni minus mollitia nam nemo nisi, non nulla odit
      praesentium provident quisquam quod reprehenderit saepe sequi tenetur
      totam voluptatem voluptates! Aliquam eaque harum ipsa ipsum mollitia nam
      natus reiciendis soluta. Eaque facere ipsum, iste libero odio sunt vel
      velit. Accusantium consequatur consequuntur corporis eveniet hic illo ipsa
      laborum omnis quod ratione?
    </p>
  </div>
</template>

<script>
export default {
  name: 'BlogPost'
}
</script>

<style lang="scss" scoped>
$margin-bottom: 20px;

.blog-post {
  &__image {
    display: block;
    width: 100%;
    margin-bottom: $margin-bottom;
  }

  &__title {
    font-size: 24px;
    line-height: 30px;
    margin-top: 0;
    margin-bottom: $margin-bottom;
    text-transform: uppercase;
  }

  &__text {
    margin-top: 0;
    margin-bottom: $margin-bottom;
  }
}
</style>
