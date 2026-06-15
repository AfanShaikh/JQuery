    $(function () {
      //   $('.btn').click(() => {
      //     console.log('clicked');
      //   });
      $(document).on('click', '.btn', function () {
        console.log('clicked');
      });
      $('body').append(`<button class="btn">button 4</button>`);
    });