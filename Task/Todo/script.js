    const DB = JSON.parse(localStorage.getItem('todo')) || [];

    let currentContainer = null;

    $(function () {
      if (DB.length <= 0) {
        $('#info').append(`<h1 class="alert">No Data available⛔</h1>`);
      }

      DB.forEach((ele) => {
        $('#info').append(`<div>
                <input type="checkbox"/>
                <h3>${ele}</h3>
                <button class="edit">edit</button>
                <button class="del">delete</button>
                </div>`);
      });

      // add
      $('.addBtn').click(function () {
        $('.alert').parent().find('h1').remove();

        let inputValue = $('#inputText').val();

        if (inputValue.trim() === '') return;

        if ($(this).text() === 'update') {
          currentContainer.find('h3').text(inputValue);

          $('.addBtn').text('add');
          $('#inputText').text('');
          currentContainer = null;
          return;
        }

        $('#info').append(`<div>
        <input type="checkbox"/>
        <h3>${inputValue}</h3>
        <button class="edit">edit</button>
        <button class="del">delete</button>
        </div>`);

        DB.push(inputValue);

        localStorage.setItem('todo', JSON.stringify(DB));

        $('#inputText').val('');
      });
      // delete

      $(document).on('click', '.del', function () {
        let value = $(this).parent().remove();
        console.log(`🚀 ~ value:`, value);
      });

      // edit

      $(document).on('click', '.edit', function () {
        currentContainer = $(this).parent();
        const text = currentContainer.find('h3').text();
        $('#inputText').val(text);
        $('.addBtn').text('update');
      });
    });