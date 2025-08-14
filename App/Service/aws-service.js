/*
 *   File : aws.js
 *   Author URI : https://evoqins.com
 *   Description : aws file upload service
 *   Integrations : axios
 *   Version : v1.1
 */

import axios from 'axios';

// AWS service 
var awsService = async function(params, file, url) {
    console.log('url:', url);
    
    try {

        let AWS_BASE_URL=  url;
        var FormData = require('form-data');
        var formData = new FormData();

        // append form data
        Object.entries(params).map(item => { formData.append(item[0], item[1]);})
        formData.append('file', { uri: file.uri, type: file.type, name: file.name}) 
        formData.append('Content-Type', file.type );

        //config
        var config = {
            method: 'post',
            url: AWS_BASE_URL,
            headers: { 
                'Content-Type': 'multipart/form-data',
                'Accept': "application/json",
            },
            data : formData,
            transformRequest: formData => formData,
        };

        // api call
        return await await axios(config)
        .then(function (response) {
            // console.log("response in AWS ::", JSON.stringify(response));
            return ({status: 'ok'}); // when successful
        })
        .catch(function (error) {
            console.log("AWS ERR: ", error);
            return ({
                status: false,
                message: 'We are facing issues with our third-party service providers. Please try later.'
            });  // when error
        });

    } catch(err) {
        console.log('Error in aws api outer catch ', err)
        return ({
            status: false, 
            message: 'We are facing issues with our third-party service providers. Please try later.'
        })
    }
};

module.exports = awsService;

