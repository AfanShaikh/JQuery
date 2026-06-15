    /* $.get('https://jsonplaceholder.typicode.com/users', function (data) {
      console.log(data);
    }); */

    /*  $(function () {
          $.get('https://jsonplaceholder.typicode.com/users')
            .done((res) => {
              console.log(`🚀 ~ res:`, res);
            })
            .fail((err) => console.log(err))
            .always(() => {
              console.log('DONE');
            });
        }); */

    $.post(
      'https://api-server-zecj.onrender.com/todo',
      { title: 'funny', name: 'mehfooz' },
      function (data) {
        console.log(data);
      },
    );

    /*  $.ajax({
      url: 'https://jsonplaceholder.typicode.com/users',
      method: 'GET',
      success: function (data) {
        console.log(data);
      },
      error: function (err) {
        console.log(err);
      },
      complete: () => {
        console.log('done');
      },
    }); */