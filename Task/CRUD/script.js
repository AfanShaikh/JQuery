$(document).ready(function() {
    
    $.get('https://jsonplaceholder.typicode.com/todos?_limit=5', function(data) {
        data.forEach(function(task) {
            let listItem = '<li data-id="' + task.id + '"><span class="task-text">' + task.title + '</span><div><button class="edit-btn">Edit</button> <button class="delete-btn">Delete</button></div></li>';
            $('#task-list').append(listItem);
        });
    });

    $('#task-form').submit(function(event) {
        event.preventDefault();

        let textTyped = $('#task-input').val().trim();

        if (textTyped === "") {
            $('#error-message').show();
            return;
        } else {
            $('#error-message').hide();
        }

        $.post('https://jsonplaceholder.typicode.com/todos', { title: textTyped, completed: false }, function(newServerTask) {
            let newListItem = '<li data-id="' + newServerTask.id + '"><span class="task-text">' + newServerTask.title + '</span><div><button class="edit-btn">Edit</button> <button class="delete-btn">Delete</button></div></li>';
            $('#task-list').append(newListItem);
            $('#task-input').val('');
        });
    });

    $('#task-list').on('click', '.delete-btn', function() {
        let dynamicLi = $(this).closest('li');
        let itemId = dynamicLi.data('id');

        $.ajax({
            url: 'https://jsonplaceholder.typicode.com/todos/' + itemId,
            type: 'DELETE',
            success: function() {
                dynamicLi.remove();
            }
        });
    });

    $('#task-list').on('click', '.edit-btn', function() {
        let dynamicLi = $(this).closest('li');
        let itemId = dynamicLi.data('id');
        let currentText = dynamicLi.find('.task-text').text();
        
        let newText = prompt("Update your task:", currentText);

        if (newText && newText.trim() !== "") {
            $.ajax({
                url: 'https://jsonplaceholder.typicode.com/todos/' + itemId,
                type: 'PUT',
                data: { title: newText.trim() },
                success: function(updatedItem) {
                    dynamicLi.find('.task-text').text(updatedItem.title);
                }
            });
        }
    });

});