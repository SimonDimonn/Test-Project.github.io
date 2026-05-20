 // ВВЕРХ

        function scrollToTop() {

            document
                .getElementById("top")
                .scrollIntoView({

                    behavior: "smooth"

                });

        }

        // ЗАПИСЬ

        function scrollToBooking() {

            document
                .getElementById("booking")
                .scrollIntoView({

                    behavior: "smooth"

                });

        }

        // О НАС

        function scrollToAbout() {

            document
                .getElementById("about")
                .scrollIntoView({

                    behavior: "smooth"

                });

        }

        // КОНТАКТЫ

        function scrollToContacts() {

            document
                .getElementById("contacts")
                .scrollIntoView({

                    behavior: "smooth"

                });

        }

        // ПОЛУЧАЕМ ФОРМУ

        const form =
            document.getElementById("bookingForm");

        // ТАБЛИЦА

        const tableBody =
            document.getElementById("tableBody");

        // ПОЛУЧАЕМ БАЗУ ДАННЫХ

        let appointments =
            JSON.parse(
                localStorage.getItem("appointments")
            ) || [];

        // ВЫВОД ТАБЛИЦЫ

        function renderAppointments() {

            tableBody.innerHTML = "";

            appointments.forEach(item => {

                tableBody.innerHTML += `

                <tr>

                    <td>${item.name}</td>

                    <td>${item.phone}</td>

                    <td>${item.service}</td>

                    <td>${item.date}</td>

                    <td>${item.comment}</td>

                </tr>

                `;

            });

        }

        // ПОКАЗАТЬ ДАННЫЕ ПРИ ЗАГРУЗКЕ

        renderAppointments();

        // ОТПРАВКА ФОРМЫ

        form.addEventListener("submit", function (e) {

            e.preventDefault();

            // СОЗДАЁМ ОБЪЕКТ

            const appointment = {

                name:
                    document.getElementById("name").value,

                phone:
                    document.getElementById("phone").value,

                service:
                    document.getElementById("service").value,

                date:
                    document.getElementById("date").value,

                comment:
                    document.getElementById("comment").value

            };

            // ДОБАВЛЯЕМ В БАЗУ

            appointments.push(appointment);

            // СОХРАНЯЕМ В localStorage

            localStorage.setItem(

                "appointments",

                JSON.stringify(appointments)

            );

            // ОБНОВЛЯЕМ ТАБЛИЦУ

            renderAppointments();

            // ОЧИСТКА ФОРМЫ

            form.reset();

            // СООБЩЕНИЕ

            alert("Запись успешно сохранена!");

        });

        // ОЧИСТКА БАЗЫ

        function clearDatabase() {

            localStorage.removeItem("appointments");

            appointments = [];

            renderAppointments();

            alert("База данных очищена!");

        }