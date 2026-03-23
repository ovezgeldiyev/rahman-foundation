$("#up").click(function () {
  var value = parseInt($("#amount").val(), 10);
  value = isNaN(value) ? 0 : value;
  if (value == 50) {
    value = 50;
  } else {
    value++;
  }
  $("#amount").val(value);
});

$("#down").click(function () {
  var value = parseInt($("#amount").val(), 10);
  value = isNaN(value) ? 0 : value;
  if (value == 1) {
    value = 1;
  } else {
    value--;
  }

  $("#amount").val(value);
});

Spinner = function (amount) {
  this.amount = amount || 1;
};

$(document).ready(function () {
  var minAmount = 1;
  var maxAmount = 50;
  var spinner;
  var amount = $('[name="amount"]')
    .change(function () {
      spinner.changeAmount(validateNumber(this, minAmount, maxAmount));
    })
    .val();

  spinner = new Spinner("spinner", amount);

  var validateNumber = function (input, min, max) {
    var $input = $(input);
    var val = Number($input.val());

    if (val < min) {
      $input.val(min);
      return min;
    } else if (val > max) {
      $input.val(max);
      return max;
    }

    return val;
  };
});
