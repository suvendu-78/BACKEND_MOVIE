const Async = (fn) => async (req, res, next) => {
  try {
    const Resp = await fn(req, res, next);
    return Resp;
  } catch (error) {
    console.log("error ", error);
    return res.json({
      success: false,
      message: error500,
    });
  }
};
export default Async;
