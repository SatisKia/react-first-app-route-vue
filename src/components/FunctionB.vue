<template>
  <div>
    <div class="div_row">
      <div :class="'button2 div_color_' + (errorFlag ? 'red' : 'white')" @click="onButtonCE">
        <span :class="'span_font_32 span_color_' + (errorFlag ? 'white' : 'red')">CE</span>
      </div>
      <div :class="'button2 div_color_' + (errorFlag ? 'red' : 'white')" @click="onButtonC">
        <span :class="'span_font_32 span_color_' + (errorFlag ? 'white' : 'red')">C</span>
      </div>
      <div class="button2 div_color_white" @click="onButtonAngle">
        <span class="span_font_25 span_color_black">{{ angleButtonText }}</span>
      </div>
      <div class="button2 div_color_white" @click="onButtonSqrt">
        <span class="span_font_40 span_color_black">√</span>
      </div>
    </div>
  </div>
</template>

<script>
import {
  angleTypeRad,
  angleTypeDeg,
  angleTypeGrad
} from '../store/calc'

export default {
  name: 'FunctionB',
  props: {
    calcFunctionService: {
      type: Object,
      required: true
    }
  },
  data () {
    return {
      angleButtonText: 'DEG',
      errorFlag: this.$store.getters['calc/errorFlag']
    }
  },
  methods: {
    setAngleButtonText (angleButtonText) {
      this.angleButtonText = angleButtonText
    },
    setErrorFlag (errorFlag) {
      this.errorFlag = errorFlag
    },
    changeAngle () {
      if (this.$store.getters['calc/angleType'] === angleTypeRad) {
        this.calcFunctionService.setAngle(angleTypeDeg)
      } else if (this.$store.getters['calc/angleType'] === angleTypeDeg) {
        this.calcFunctionService.setAngle(angleTypeGrad)
      } else if (this.$store.getters['calc/angleType'] === angleTypeGrad) {
        this.calcFunctionService.setAngle(angleTypeRad)
      }
    },
    onButtonFunction (func) {
      if (!this.$store.getters['calc/errorFlag']) {
        func()
      }
    },
    onButtonClear (allFlag) {
      this.calcFunctionService.clearEntry(allFlag)
    },
    onButtonCE () {
      this.onButtonClear(false)
    },
    onButtonC () {
      this.onButtonClear(true)
    },
    onButtonAngle () {
      this.onButtonFunction(() => {
        this.changeAngle()
      })
    },
    onButtonSqrt () {
      this.onButtonFunction(() => {
        this.calcFunctionService.funcSqrt()
        this.calcFunctionService.setOp()
      })
    }
  },
  mounted () {
    console.log('FunctionB mounted')
  },
  beforeDestroy () {
    console.log('FunctionB beforeDestroy')
  }
}
</script>
