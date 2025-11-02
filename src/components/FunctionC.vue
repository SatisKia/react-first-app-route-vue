<template>
  <div>
    <div class="div_row">
      <div class="button2 func1 div_color_white" @click="onButtonSin">
        <span class="span_font_32 span_color_black">sin</span>
      </div>
      <div class="button2 func1 div_color_white" @click="onButtonCos">
        <span class="span_font_32 span_color_black">cos</span>
      </div>
      <div class="button2 func2 div_color_white" @click="onButtonTan">
        <span class="span_font_32 span_color_black">tan</span>
      </div>
    </div>
    <div class="div_row">
      <div class="button2 func1 div_color_white" @click="onButtonArcSin">
        <span class="span_font_32 span_color_black">asin</span>
      </div>
      <div class="button2 func1 div_color_white" @click="onButtonArcCos">
        <span class="span_font_32 span_color_black">acos</span>
      </div>
      <div class="button2 func2 div_color_white" @click="onButtonArcTan">
        <span class="span_font_32 span_color_black">atan</span>
      </div>
    </div>
    <div class="div_row">
      <div class="button2 func1 div_color_white" @click="onButtonLog">
        <span class="span_font_32 span_color_black">ln</span>
      </div>
      <div class="button2 func1 div_color_white" @click="onButtonLog10">
        <span class="span_font_32 span_color_black">log</span>
      </div>
      <div class="button2 func2 div_color_white" @click="onButtonSqr">
        <span class="span_font_32 span_color_black">sqr</span>
      </div>
    </div>
    <div class="div_row">
      <div class="button3 func1 div_color_white" @click="onButtonExp">
        <span class="span_font_32 span_color_black">exp</span>
      </div>
      <div class="button3 func1 div_color_white" @click="onButtonExp10">
        <span class="span_font_32 span_color_black">exp10</span>
      </div>
      <div class="button3 func2 div_color_white" @click="onButtonInt">
        <span class="span_font_32 span_color_black">int</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'FunctionC',
  props: {
    calcFunctionService: {
      type: Object,
      required: true
    }
  },
  methods: {
    onButtonFunction (func) {
      if (!this.$store.getters['calc/errorFlag']) {
        func()
      }
    },
    onButtonSin () {
      this.onButtonFunction(() => {
        this.calcFunctionService.funcSin()
        this.calcFunctionService.setOp()
      })
    },
    onButtonCos () {
      this.onButtonFunction(() => {
        this.calcFunctionService.funcCos()
        this.calcFunctionService.setOp()
      })
    },
    onButtonTan () {
      this.onButtonFunction(() => {
        this.calcFunctionService.funcTan()
        this.calcFunctionService.setOp()
      })
    },
    onButtonArcSin () {
      this.onButtonFunction(() => {
        this.calcFunctionService.funcArcSin()
        this.calcFunctionService.setOp()
      })
    },
    onButtonArcCos () {
      this.onButtonFunction(() => {
        this.calcFunctionService.funcArcCos()
        this.calcFunctionService.setOp()
      })
    },
    onButtonArcTan () {
      this.onButtonFunction(() => {
        this.calcFunctionService.funcArcTan()
        this.calcFunctionService.setOp()
      })
    },
    onButtonLog () {
      this.onButtonFunction(() => {
        this.calcFunctionService.funcLog()
        this.calcFunctionService.setOp()
      })
    },
    onButtonLog10 () {
      this.onButtonFunction(() => {
        this.calcFunctionService.funcLog10()
        this.calcFunctionService.setOp()
      })
    },
    onButtonSqr () {
      this.onButtonFunction(() => {
        this.calcFunctionService.funcSqr()
        this.calcFunctionService.setOp()
      })
    },
    onButtonExp () {
      this.onButtonFunction(() => {
        this.calcFunctionService.funcExp()
        this.calcFunctionService.setOp()
      })
    },
    onButtonExp10 () {
      this.onButtonFunction(() => {
        this.calcFunctionService.funcExp10()
        this.calcFunctionService.setOp()
      })
    },
    onButtonInt () {
      this.onButtonFunction(() => {
        this.calcFunctionService.funcInt()
        this.calcFunctionService.setOp()
      })
    }
  },
  mounted () {
    console.log('FunctionC mounted')
  },
  beforeDestroy () {
    console.log('FunctionC beforeDestroy')
  }
}
</script>

<style>
.func1 {
  width: 107px !important;
}
.func2 {
  width: 106px !important;
}
</style>
