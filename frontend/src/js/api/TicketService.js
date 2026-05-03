/**
 *  Класс для связи с сервером.
 *  Содержит методы для отправки запросов на сервер и получения ответов
 * */
export default class TicketService {
  constructor(url) {
    this.url = url;
  }

  list(callback) {
    fetch(this.url)
      .then(response => response.json())
      .then(data => callback(null, data))
      .catch(error => callback(error));
  }

  get(id, callback) {
    fetch(`${this.url}/${id}`)
      .then(response => response.json())
      .then(data => callback(null, data))
      .catch(error => callback(error));
  }

  create(data, callback) {
    fetch(`${this.url}/${data}`)
      .then(response => response.json())
      .then(data => callback(null, data))
      .catch(error => callback(error));
  }

  update(id, data, callback) {
    fetch(`${this.url}/${data}/${id}`)
      .then(response => response.json())
      .then(data => callback(null, data))
      .catch(error => callback(error));
  }

  delete(id, callback) {
    fetch(`${this.url}/${id}`)
      .then(response => response.json())
      .then(data => callback(null, data))
      .catch(error => callback(error));
  }
}