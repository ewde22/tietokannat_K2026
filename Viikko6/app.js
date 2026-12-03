var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);

app.use('/example',
    function(req,res,next){
        console.log('The example middleware called');
        next();
    }
);

app.get('/example', function(req, res) {
    res.send('GET-metodi toimii');
});

app.get('/example/:name', function(req, res) {
    res.send('Hello ' + req.params.name);
});

app.get('/example/:firstName/:lastName', function(req, res) {
    res.send('Hello ' + req.params.firstName + ' ' + req.params.lastName);
});

app.post('/example', function(req, res) {
    res.send(req.body);
});

module.exports = app;
