const logTimeMiddleware = (req, res, next) => {
    const startTime = Date.now();
    req.UUID = crypto.randomUUID();
    console.log(`time: ${startTime} - request with id ${req.UUID} started!!`);
    res.on('finish', () => {
        const endTime = Date.now();
        const duration = endTime - startTime;
        console.log(`time: ${endTime} - request with id ${req.UUID} finished!!`);
        console.log(`request with id ${req.UUID} took ${duration} ms`);
    });
    next();
};

export default logTimeMiddleware;
    